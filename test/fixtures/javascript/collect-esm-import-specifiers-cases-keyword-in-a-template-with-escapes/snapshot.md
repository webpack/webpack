## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,28]="`import \"./nope\"" `[28,29] ;[29,30] import[31,37] string[38,43|39,42]="./a" ;[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: VariableDeclaration[0,30] kind="const"
    declarations: VariableDeclarator[6,29]
      id: Identifier[6,7] name="s"
      init: TemplateLiteral[10,29]
        quasis: TemplateElement[11,28] value={"raw":"\\`import \"./nope\"","cooked":"`import \"./nope\""} tail
  body[1]: ImportDeclaration[31,44]
    source: Literal[38,43] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = `\`import "./nope"`;
import "./a";
```

## prints {"mode":"minify"}: code

```
const s=`\`import "./nope"`;import"./a";
```

## prints {"mode":"copy"}: code

```
const s = `\`import "./nope"`; import "./a";
```
