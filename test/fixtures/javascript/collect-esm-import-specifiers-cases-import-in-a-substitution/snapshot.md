## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,11] ${[11,13] name[13,18] import[19,25] ([25,26] string[26,31|27,30]="./a" )[31,32] }[32,33] template[33,33] `[33,34] ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: VariableDeclaration[0,35] kind="const"
    declarations: VariableDeclarator[6,34]
      id: Identifier[6,7] name="s"
      init: TemplateLiteral[10,34]
        quasis[0]: TemplateElement[11,11] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[33,33] value={"raw":"","cooked":""} tail
        expressions: AwaitExpression[13,32]
          argument: ImportExpression[19,32]
            source: Literal[26,31] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = `${await import("./a")}`;
```

## prints {"mode":"minify"}: code

```
const s=`${await import("./a")}`;
```
