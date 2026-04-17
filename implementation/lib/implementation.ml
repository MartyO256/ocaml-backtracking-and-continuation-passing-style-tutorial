type 'a tree =
  | Node of
      { left : 'a tree
      ; value : 'a
      ; right : 'a tree
      }
  | Empty

type 'a predicate = 'a -> bool

exception Not_found

let rec find (p : 'a predicate) (t : 'a tree) : 'a =
  match t with
  | Node { left; value; right } ->
    if p value
    then value
    else (
      try find p left with
      | Not_found -> find p right)
  | Empty -> raise Not_found
;;

let rec find_opt (p : 'a predicate) (t : 'a tree) : 'a option =
  match t with
  | Node { left; value; right } ->
    if p value
    then Some value
    else (
      match find_opt p left with
      | Some value -> Some value
      | None -> find_opt p right)
  | Empty -> None
;;

let rec find_cps
          (p : 'a predicate)
          (t : 'a tree)
          (success : 'a -> 'b)
          (failure : unit -> 'b)
  : 'b
  =
  match t with
  | Node { left; value; right } ->
    if p value
    then success value
    else find_cps p left success (fun () -> find_cps p right success failure)
  | Empty -> failure ()
;;
