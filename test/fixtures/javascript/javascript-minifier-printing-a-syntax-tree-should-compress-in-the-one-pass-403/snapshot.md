## tokenizes: tokens

```
{[0,1] string[1,13|2,12]="use strict" }[13,14] name[14,15] =[15,16] num[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: BlockStatement[0,14]
    body: ExpressionStatement[1,13]
      expression: Literal[1,13] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,17]
    expression: AssignmentExpression[14,17] operator="="
      left: Identifier[14,15] name="x"
      right: Literal[16,17] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
{
  "use strict";
}
x = 1;
```

## prints {"mode":"minify"}: code

```
{"use strict"}x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=1;
```

## prints {"mode":"copy"}: code

```
{"use strict"}x=1
```
