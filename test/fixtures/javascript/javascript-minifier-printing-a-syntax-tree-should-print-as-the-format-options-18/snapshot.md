## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] num[9,10] ;[10,11] name[12,13] .[13,14] name[14,17] =[18,19] name[20,22] ;[22,23] var[24,27] name[28,31] =[32,33] num[34,35] ;[35,36] name[37,38] .[38,39] name[39,40] =[41,42] name[43,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,6] name="𞤀"
      init: Literal[9,10] value=1 raw="1"
  body[1]: ExpressionStatement[12,23]
    expression: AssignmentExpression[12,22] operator="="
      left: MemberExpression[12,17]
        object: Identifier[12,13] name="o"
        property: Identifier[14,17] name="𞤀a"
      right: Identifier[20,22] name="𞤀"
  body[2]: VariableDeclaration[24,36] kind="var"
    declarations: VariableDeclarator[28,35]
      id: Identifier[28,31] name="a𞤀"
      init: Literal[34,35] value=2 raw="2"
  body[3]: ExpressionStatement[37,46]
    expression: AssignmentExpression[37,46] operator="="
      left: MemberExpression[37,40]
        object: Identifier[37,38] name="o"
        property: Identifier[39,40] name="x"
      right: Identifier[43,46] name="a𞤀"
```

## prints {"mode":"beautify"}: code

```
var \u{1e900} = 1;
o["𞤀a"] = \u{1e900};
var a\u{1e900} = 2;
o.x = a\u{1e900};
```

## prints {"mode":"minify"}: code

```
var \u{1e900}=1;o["𞤀a"]=\u{1e900};var a\u{1e900}=2;o.x=a\u{1e900};
```

## prints {"mode":"copy"}: code

```
var 𞤀 = 1; o.𞤀a = 𞤀; var a𞤀 = 2; o.x = a𞤀
```
