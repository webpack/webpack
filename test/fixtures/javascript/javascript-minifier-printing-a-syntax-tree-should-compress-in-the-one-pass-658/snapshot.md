## tokenizes: tokens

```
var[0,3] name[4,7] ;[7,8] name[8,9] =[9,10] +/-[10,11] string[11,14|12,13]="a" end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="NaN"
  body[1]: ExpressionStatement[8,14]
    expression: AssignmentExpression[8,14] operator="="
      left: Identifier[8,9] name="x"
      right: UnaryExpression[10,14] prefix operator="+"
        argument: Literal[11,14] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
var NaN;
x = +"a";
```

## prints {"mode":"minify"}: code

```
var NaN;x=+"a";
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
var NaN;x=0/0;
```

## prints {"mode":"copy"}: code

```
var NaN;x=+"a"
```
