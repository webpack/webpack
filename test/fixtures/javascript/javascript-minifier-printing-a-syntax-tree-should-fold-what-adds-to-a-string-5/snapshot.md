## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,14] .[14,15] name[15,24] ;[24,25] name[25,26] .[26,27] name[27,34] =[34,35] ([35,36] )[36,37] =>[37,39] num[39,40] ;[40,41] name[41,42] =[42,43] [[43,44] num[44,45] ][45,46] +/-[46,47] string[47,49|48,48]="" end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: VariableDeclaration[0,25] kind="const"
    declarations: VariableDeclarator[6,24]
      id: Identifier[6,7] name="p"
      init: MemberExpression[8,24]
        object: Identifier[8,14] name="Object"
        property: Identifier[15,24] name="prototype"
  body[1]: ExpressionStatement[25,41]
    expression: AssignmentExpression[25,40] operator="="
      left: MemberExpression[25,34]
        object: Identifier[25,26] name="p"
        property: Identifier[27,34] name="valueOf"
      right: ArrowFunctionExpression[35,40] expression
        body: Literal[39,40] value=7 raw="7"
  body[2]: ExpressionStatement[41,49]
    expression: AssignmentExpression[41,49] operator="="
      left: Identifier[41,42] name="a"
      right: BinaryExpression[43,49] operator="+"
        left: ArrayExpression[43,46]
          elements: Literal[44,45] value=1 raw="1"
        right: Literal[47,49] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
const p = Object.prototype;
p.valueOf = () => 7;
a = [1] + "";
```

## prints {"mode":"minify"}: code

```
const p=Object.prototype;p.valueOf=()=>7;a=[1]+"";
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
const p=Object.prototype;p.valueOf=()=>7,a=[1]+"";
```

## prints {"mode":"copy"}: code

```
const p=Object.prototype;p.valueOf=()=>7;a=[1]+""
```
