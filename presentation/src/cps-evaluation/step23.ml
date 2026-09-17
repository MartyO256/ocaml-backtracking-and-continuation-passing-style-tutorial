if (fun v -> v >= 30) 20
then success 20
else
  find_cps (fun v -> v >= 30) Empty success
    (fun () ->
      find_cps (fun v -> v >= 30) Empty
        success
        (fun () -> 
          find_cps (fun v -> v >= 30)
            (Node { left = Empty; value = 30; right = Empty })
            success failure
        )
    )