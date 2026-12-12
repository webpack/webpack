## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,11] ${[11,13] {[13,14] name[15,16] :[16,17] string[18,21|19,20]="}" }[22,23] .[23,24] name[24,25] }[25,26] template[26,26] `[26,27] ;[27,28] import[29,35] string[36,41|37,40]="./a" ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="const"
    declarations: VariableDeclarator[6,27]
      id: Identifier[6,7] name="s"
      init: TemplateLiteral[10,27]
        quasis[0]: TemplateElement[11,11] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[26,26] value={"raw":"","cooked":""} tail
        expressions: MemberExpression[13,25]
          object: ObjectExpression[13,23]
            properties: Property[15,21] kind="init"
              key: Identifier[15,16] name="a"
              value: Literal[18,21] value="}" raw="\"}\""
          property: Identifier[24,25] name="a"
  body[1]: ImportDeclaration[29,42]
    source: Literal[36,41] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = `${{ a: "}" }.a}`;
import "./a";
```

## prints {"mode":"minify"}: code

```
const s=`${{a:"}"}.a}`;import"./a";
```

## prints {"mode":"copy"}: code

```
const s = `${{ a: "}" }.a}`; import "./a";
```
