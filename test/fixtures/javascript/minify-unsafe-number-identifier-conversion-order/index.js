var steps=[],x={valueOf(){steps.push('convert');return 2}};function side(){steps.push('side');return 3}console.log(Number(x),Number(x,side()),steps.join(','))
