(fun p t success failure ->
  match t with
  | Node { left; value; right } ->
    if p value
    then success value
    else
      find_cps p left success
        (fun () -> find_cps p right success failure)
  | Empty -> failure ()
)
  (fun v -> v >= 30)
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