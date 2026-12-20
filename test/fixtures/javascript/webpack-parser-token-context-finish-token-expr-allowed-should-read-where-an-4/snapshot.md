## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] `[8,9] template[9,9] ${[9,11] num[11,12] /[13,14] num[15,16] }[16,17] template[17,17] ${[17,19] regexp[19,23|20,22]=/re/ .[23,24] name[24,30] }[30,31] template[31,31] `[31,32] ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: VariableDeclaration[0,33] kind="var"
    declarations: VariableDeclarator[4,32]
      id: Identifier[4,5] name="t"
      init: TemplateLiteral[8,32]
        quasis[0]: TemplateElement[9,9] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[17,17] value={"raw":"","cooked":""}
        quasis[2]: TemplateElement[31,31] value={"raw":"","cooked":""} tail
        expressions[0]: BinaryExpression[11,16] operator="/"
          left: Literal[11,12] value=1 raw="1"
          right: Literal[15,16] value=2 raw="2"
        expressions[1]: MemberExpression[19,30]
          object: Literal[19,23] raw="/re/"
          property: Identifier[24,30] name="source"
```

## prints {"mode":"beautify"}: code

```
var t = `${1 / 2}${/re/.source}`;
```

## prints {"mode":"minify"}: code

```
var t=`${1/2}${/re/.source}`;
```
