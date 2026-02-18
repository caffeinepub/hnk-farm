import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type FruitType = {
    #apples;
    #pears;
    #plums;
    #cherries;
    #other : Text;
  };

  public type DirectCircleRequest = {
    id : Nat;
    name : Text;
    email : Text;
    message : Text;
    preferredFruit : FruitType;
    submittedBy : Principal;
    timestamp : Int;
  };

  public type HarvestReservation = {
    id : Nat;
    productType : FruitType;
    quantity : Nat;
    contactInfo : Text;
    submittedBy : Principal;
    timestamp : Int;
  };

  public type UserProfile = {
    name : Text;
    email : Text;
  };

  // Internal state (persistent to support async actor system)
  var requestCounter : Nat = 0;
  var reservationCounter : Nat = 0;

  let directCircleRequests = Map.empty<Nat, DirectCircleRequest>();
  let harvestReservations = Map.empty<Nat, HarvestReservation>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Simulate timestamp for submission
  func getCurrentTimestamp() : Int {
    0;
  };

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Direct Circle Request - Open to all (including guests) as it's a public interest form
  public shared ({ caller }) func submitDirectCircleRequest(name : Text, email : Text, message : Text, preferredFruit : FruitType) : async Nat {
    requestCounter += 1;
    let request : DirectCircleRequest = {
      id = requestCounter;
      name;
      email;
      message;
      preferredFruit;
      submittedBy = caller;
      timestamp = getCurrentTimestamp();
    };

    directCircleRequests.add(request.id, request);
    request.id;
  };

  // Harvest Reservation - Requires authenticated user (not guests)
  public shared ({ caller }) func submitHarvestReservation(productType : FruitType, quantity : Nat, contactInfo : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit harvest reservations");
    };

    reservationCounter += 1;
    let reservation : HarvestReservation = {
      id = reservationCounter;
      productType;
      quantity;
      contactInfo;
      submittedBy = caller;
      timestamp = getCurrentTimestamp();
    };

    harvestReservations.add(reservation.id, reservation);
    reservation.id;
  };

  // Admin-only: View all Direct Circle requests
  public query ({ caller }) func getAllDirectCircleRequests() : async [DirectCircleRequest] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all requests");
    };
    directCircleRequests.values().toArray();
  };

  // Admin-only: View all harvest reservations
  public query ({ caller }) func getAllHarvestReservations() : async [HarvestReservation] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all reservations");
    };
    harvestReservations.values().toArray();
  };
};
