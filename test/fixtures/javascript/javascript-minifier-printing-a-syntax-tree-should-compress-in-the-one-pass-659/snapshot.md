## tokenizes: tokens

```
name[0,1] =[1,2] +/-[2,3] string[3,6|4,5]="a" ;[6,7] name[7,11] ([11,12] string[12,14|13,13]="" )[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: AssignmentExpression[0,6] operator="="
      left: Identifier[0,1] name="x"
      right: UnaryExpression[2,6] prefix operator="+"
        argument: Literal[3,6] value="a" raw="\"a\""
  body[1]: ExpressionStatement[7,15]
    expression: CallExpression[7,15]
      callee: Identifier[7,11] name="eval"
      arguments: Literal[12,14] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
x = +"a";
eval("");
```

## prints {"mode":"minify"}: code

```
x=+"a";eval("");
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=0/0,eval("");
```

## prints {"mode":"copy"}: code

```
x=+"a";eval("")
```
