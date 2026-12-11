## tokenizes: tokens

```
{[0,1] string[1,13|2,12]="use strict" ;[13,14] name[14,15] ([15,16] )[16,17] }[17,18] name[18,19] =[19,20] num[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: BlockStatement[0,18]
    body[0]: ExpressionStatement[1,14]
      expression: Literal[1,13] value="use strict" raw="\"use strict\""
    body[1]: ExpressionStatement[14,17]
      expression: CallExpression[14,17]
        callee: Identifier[14,15] name="g"
  body[1]: ExpressionStatement[18,21]
    expression: AssignmentExpression[18,21] operator="="
      left: Identifier[18,19] name="x"
      right: Literal[20,21] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
{
  "use strict";
  g();
}
x = 1;
```

## prints {"mode":"minify"}: code

```
{"use strict";g()}x=1;
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{"toplevel":false}}: code

```
{"use strict";g()}x=1;
```

## prints {"mode":"copy"}: code

```
{"use strict";g()}x=1
```
