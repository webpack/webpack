## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,12] ${[12,14] {[14,15] name[16,17] :[17,18] ([19,20] )[20,21] =>[22,24] {[25,26] return[27,33] num[34,35] ;[35,36] }[37,38] }[39,40] }[40,41] template[41,59] `[59,60] ;[60,61] import[62,68] string[69,74|70,73]="./a" ;[74,75] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: VariableDeclaration[0,61] kind="const"
    declarations: VariableDeclarator[6,60]
      id: Identifier[6,7] name="s"
      init: TemplateLiteral[10,60]
        quasis[0]: TemplateElement[11,12] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[41,59] value={"raw":"y import(\"./nope\")","cooked":"y import(\"./nope\")"} tail
        expressions: ObjectExpression[14,40]
          properties: Property[16,38] kind="init"
            key: Identifier[16,17] name="a"
            value: ArrowFunctionExpression[19,38]
              body: BlockStatement[25,38]
                body: ReturnStatement[27,36]
                  argument: Literal[34,35] value=1 raw="1"
  body[1]: ImportDeclaration[62,75]
    source: Literal[69,74] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = `x${{ a: () => 1 }}y import("./nope")`;
import "./a";
```

## prints {"mode":"minify"}: code

```
const s=`x${{a:()=>1}}y import("./nope")`;import"./a";
```

## prints {"mode":"copy"}: code

```
const s = `x${{ a: () => { return 1; } }}y import("./nope")`; import "./a";
```
