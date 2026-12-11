## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,11] ${[11,13] import[13,19] .[19,20] name[20,24] .[24,25] name[25,28] }[28,29] template[29,29] `[29,30] ;[30,31] import[32,38] string[39,44|40,43]="./a" ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: VariableDeclaration[0,31] kind="const"
    declarations: VariableDeclarator[6,30]
      id: Identifier[6,7] name="s"
      init: TemplateLiteral[10,30]
        quasis[0]: TemplateElement[11,11] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[29,29] value={"raw":"","cooked":""} tail
        expressions: MemberExpression[13,28]
          object: MetaProperty[13,24]
            meta: Identifier[13,19] name="import"
            property: Identifier[20,24] name="meta"
          property: Identifier[25,28] name="url"
  body[1]: ImportDeclaration[32,45]
    source: Literal[39,44] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = `${import.meta.url}`;
import "./a";
```

## prints {"mode":"minify"}: code

```
const s=`${import.meta.url}`;import"./a";
```

## prints {"mode":"copy"}: code

```
const s = `${import.meta.url}`; import "./a";
```
