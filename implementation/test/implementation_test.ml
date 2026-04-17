open Implementation

let t : int tree =
  Node
    { left = Node { left = Empty; value = 20; right = Empty }
    ; value = 10
    ; right =
        Node
          { left = Node { left = Empty; value = 40; right = Empty }
          ; value = 30
          ; right = Node { left = Empty; value = 50; right = Empty }
          }
    }
;;

let greater_than_60 : int predicate = fun v -> v > 60
let greater_than_40 : int predicate = fun v -> v > 40
let greater_than_10 : int predicate = fun v -> v > 10

let%test "find_raises_if_no_element_matches" =
  try
    let _ = find greater_than_60 t in
    false
  with
  | Not_found -> true
;;

let%test "find_evaluates_to_matching_element_1" = find greater_than_10 t = 20
let%test "find_evaluates_to_matching_element_2" = find greater_than_40 t = 50

let%test "find_opt_evaluates_to_none_if_no_element_matches" =
  Option.is_none (find_opt greater_than_60 t)
;;

let%test "find_opt_evaluates_to_matching_element_1" = find_opt greater_than_10 t = Some 20
let%test "find_opt_evaluates_to_matching_element_2" = find_opt greater_than_40 t = Some 50

let%test "find_cps_calls_failure_if_no_element_matches" =
  find_cps greater_than_60 t (fun _ -> false) (fun () -> true)
;;

let%test "find_cps_calls_success_with_matching_element_1" =
  find_cps greater_than_10 t (fun v -> v = 20) (fun () -> false)
;;

let%test "find_cps_calls_success_with_matching_element_2" =
  find_cps greater_than_40 t (fun v -> v = 50) (fun () -> false)
;;
