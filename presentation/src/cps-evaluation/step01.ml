let t : int tree =
  Node
    { left = Node { left = Empty; value = 20; right = Empty }
    ; value = 10
    ; right = Node { left = Empty; value = 30; right = Empty }
    }
in

let p : int predicate = fun v -> v >= 30 in

find_cps p t success failure
