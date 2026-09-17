find_cps (fun v -> v >= 30) (
  Node
    { left = Node { left = Empty; value = 20; right = Empty }
    ; value = 10
    ; right = Node { left = Empty; value = 30; right = Empty }
    }
) success failure
