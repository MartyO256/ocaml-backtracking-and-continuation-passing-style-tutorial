try
  (
    try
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
        Empty
    with
    Not_found ->
      find (fun v -> v >= 30) Empty
  )
with
Not_found ->
  find
    (fun v -> v >= 30)
    (Node { left = Empty; value = 30; right = Empty })
