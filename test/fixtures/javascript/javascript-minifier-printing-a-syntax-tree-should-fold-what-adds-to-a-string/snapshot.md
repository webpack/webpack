## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,24] =[24,25] ([25,26] )[26,27] =>[27,29] string[29,32|30,31]="!" ;[32,33] name[33,34] =[34,35] [[35,36] num[36,37] ,[37,38] num[38,39] ][39,40] +/-[40,41] string[41,43|42,42]="" ;[43,44] name[44,45] =[45,46] typeof[46,52] name[53,54] +/-[54,55] [[55,56] ][56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: ExpressionStatement[0,33]
    expression: AssignmentExpression[0,32] operator="="
      left: MemberExpression[0,24]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,24] name="toString"
      right: ArrowFunctionExpression[25,32] expression
        body: Literal[29,32] value="!" raw="\"!\""
  body[1]: ExpressionStatement[33,44]
    expression: AssignmentExpression[33,43] operator="="
      left: Identifier[33,34] name="a"
      right: BinaryExpression[35,43] operator="+"
        left: ArrayExpression[35,40]
          elements[0]: Literal[36,37] value=1 raw="1"
          elements[1]: Literal[38,39] value=2 raw="2"
        right: Literal[41,43] raw="\"\""
  body[2]: ExpressionStatement[44,57]
    expression: AssignmentExpression[44,57] operator="="
      left: Identifier[44,45] name="b"
      right: BinaryExpression[46,57] operator="+"
        left: UnaryExpression[46,54] prefix operator="typeof"
          argument: Identifier[53,54] name="c"
        right: ArrayExpression[55,57]
```

## prints {"mode":"beautify"}: code

```
Array.prototype.toString = () => "!";
a = [1, 2] + "";
b = typeof c + [];
```

## prints {"mode":"minify"}: code

```
Array.prototype.toString=()=>"!";a=[1,2]+"";b=typeof c+[];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
Array.prototype.toString=()=>"!",a=[1,2]+"",b=typeof c+[];
```

## prints {"mode":"copy"}: code

```
Array.prototype.toString=()=>"!";a=[1,2]+"";b=typeof c+[]
```
