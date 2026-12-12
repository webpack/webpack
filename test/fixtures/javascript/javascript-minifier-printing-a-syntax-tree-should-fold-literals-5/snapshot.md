## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,25] =[25,26] name[26,27] ;[27,28] name[28,34] .[34,35] name[35,44] .[44,45] name[45,53] =[53,54] name[54,55] ;[55,56] name[56,57] =[57,58] [[58,59] regexp[59,62|60,61]=/a/ .[62,63] name[63,71] ([71,72] )[72,73] ,[73,74] num[74,76]=1n .[76,77] name[77,85] ([85,86] )[86,87] ,[87,88] string[88,90|89,89]="" +/-[90,91] regexp[91,94|92,93]=/b/ ,[94,95] `[95,96] template[96,96] ${[96,98] regexp[98,101|99,100]=/c/ }[101,102] template[102,102] `[102,103] ][103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: ExpressionStatement[0,28]
    expression: AssignmentExpression[0,27] operator="="
      left: MemberExpression[0,25]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="RegExp"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,25] name="toString"
      right: Identifier[26,27] name="f"
  body[1]: ExpressionStatement[28,56]
    expression: AssignmentExpression[28,55] operator="="
      left: MemberExpression[28,53]
        object: MemberExpression[28,44]
          object: Identifier[28,34] name="BigInt"
          property: Identifier[35,44] name="prototype"
        property: Identifier[45,53] name="toString"
      right: Identifier[54,55] name="g"
  body[2]: ExpressionStatement[56,104]
    expression: AssignmentExpression[56,104] operator="="
      left: Identifier[56,57] name="x"
      right: ArrayExpression[58,104]
        elements[0]: CallExpression[59,73]
          callee: MemberExpression[59,71]
            object: Literal[59,62] raw="/a/"
            property: Identifier[63,71] name="toString"
        elements[1]: CallExpression[74,87]
          callee: MemberExpression[74,85]
            object: Literal[74,76] value=1n raw="1n"
            property: Identifier[77,85] name="toString"
        elements[2]: BinaryExpression[88,94] operator="+"
          left: Literal[88,90] raw="\"\""
          right: Literal[91,94] raw="/b/"
        elements[3]: TemplateLiteral[95,103]
          quasis[0]: TemplateElement[96,96] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[102,102] value={"raw":"","cooked":""} tail
          expressions: Literal[98,101] raw="/c/"
```

## prints {"mode":"beautify"}: code

```
RegExp.prototype.toString = f;
BigInt.prototype.toString = g;
x = [/a/.toString(), 1n.toString(), "" + /b/, `${/c/}`];
```

## prints {"mode":"minify"}: code

```
RegExp.prototype.toString=f;BigInt.prototype.toString=g;x=[/a/.toString(),1n.toString(),""+/b/,`${/c/}`];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
RegExp.prototype.toString=f,BigInt.prototype.toString=g,x=[/a/.toString(),1n.toString(),""+/b/,`${/c/}`];
```

## prints {"mode":"copy"}: code

```
RegExp.prototype.toString=f;BigInt.prototype.toString=g;x=[/a/.toString(),1n.toString(),""+/b/,`${/c/}`]

```
