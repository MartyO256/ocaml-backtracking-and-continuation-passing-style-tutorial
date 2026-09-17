if (fun v -> v >= 30) 10
then success 10
else
  find_cps (fun v -> v >= 30)
    (Node { left = Empty; value = 20; right = Empty })
    success
    (fun () -> 
      find_cps (fun v -> v >= 30)
        (Node { left = Empty; value = 30; right = Empty })
        success
        failure
    )