(fun t success failure ->
  match t with
  | Node { left; value; right } ->
    if (fun v -> v >= 30) value
    then success value
    else
      find_cps (fun v -> v >= 30) left success
        (fun () -> find_cps (fun v -> v >= 30) right success failure)
  | Empty -> failure ()
)
  Empty
  success
  (fun () ->
    find_cps (fun v -> v >= 30) Empty
      success
      (fun () -> 
        find_cps (fun v -> v >= 30)
          (Node { left = Empty; value = 30; right = Empty })
          success failure
      )
  )