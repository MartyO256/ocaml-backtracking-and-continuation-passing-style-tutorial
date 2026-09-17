try
  (fun t ->
    match t with
    | Node { left; value; right } ->
      if (fun v -> v >= 30) value
      then value
      else (
        try find (fun v -> v >= 30) left with
        Not_found -> find (fun v -> v >= 30) right
      )
    | Empty -> raise Not_found
  )
    (Node { left = Empty; value = 20; right = Empty })
with
Not_found ->
  find
    (fun v -> v >= 30)
    (Node { left = Empty; value = 30; right = Empty })
