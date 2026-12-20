## tokenizes: tokens

```
name[0,1] =[1,2] `[2,3] template[3,3] ${[3,5] regexp[5,8|6,7]=/a/ }[8,9] template[9,10] ${[10,12] num[12,13] ?[13,14] regexp[14,17|15,16]=/c/ :[17,18] regexp[18,21|19,20]=/d/ }[21,22] template[22,23] ${[23,25] name[25,26] ?[26,27] regexp[27,30|28,29]=/e/ :[30,31] regexp[31,34|32,33]=/f/ }[34,35] template[35,35] `[35,36] ;[36,37] name[37,38] =[38,39] `[39,40] template[40,40] ${[40,42] regexp[42,45|43,44]=/g/ }[45,46] template[46,46] `[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: ExpressionStatement[0,37]
    expression: AssignmentExpression[0,36] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[2,36]
        quasis[0]: TemplateElement[3,3] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[9,10] value={"raw":" ","cooked":" "}
        quasis[2]: TemplateElement[22,23] value={"raw":" ","cooked":" "}
        quasis[3]: TemplateElement[35,35] value={"raw":"","cooked":""} tail
        expressions[0]: Literal[5,8] raw="/a/"
        expressions[1]: ConditionalExpression[12,21]
          test: Literal[12,13] value=1 raw="1"
          consequent: Literal[14,17] raw="/c/"
          alternate: Literal[18,21] raw="/d/"
        expressions[2]: ConditionalExpression[25,34]
          test: Identifier[25,26] name="a"
          consequent: Literal[27,30] raw="/e/"
          alternate: Literal[31,34] raw="/f/"
  body[1]: ExpressionStatement[37,47]
    expression: AssignmentExpression[37,47] operator="="
      left: Identifier[37,38] name="y"
      right: TemplateLiteral[39,47]
        quasis[0]: TemplateElement[40,40] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[46,46] value={"raw":"","cooked":""} tail
        expressions: Literal[42,45] raw="/g/"
```

## prints {"mode":"beautify"}: code

```
x = `${/a/} ${1 ? /c/ : /d/} ${a ? /e/ : /f/}`;
y = `${/g/}`;
```

## prints {"mode":"minify"}: code

```
x=`${/a/} ${1?/c/:/d/} ${a?/e/:/f/}`;y=`${/g/}`;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=`/a/ /c/ ${a?/e/:/f/}`,y="/g/";
```

## prints {"mode":"copy"}: code

```
x=`${/a/} ${1?/c/:/d/} ${a?/e/:/f/}`;y=`${/g/}`

```
