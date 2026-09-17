(fun p t ->
  match t with
  | Node { left; value; right } ->
    if p value
    then value
    else (
      try find p left with
      Not_found -> find p right
    )
  | Empty -> raise Not_found
)
  (fun v -> v >= 30)
  (Node
    { left = Node { left = Empty; value = 20; right = Empty }
    ; value = 10
    ; right = Node { left = Empty; value = 30; right = Empty }
    }
  )
