## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,11] ${[11,13] ([13,14] ([14,15] )[15,16] =>[17,19] {[20,21] return[22,28] string[29,32|30,31]="}" ;[32,33] }[34,35] )[35,36] ([36,37] )[37,38] }[38,39] template[39,39] `[39,40] ;[40,41] import[42,48] string[49,54|50,53]="./a" ;[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: VariableDeclaration[0,41] kind="const"
    declarations: VariableDeclarator[6,40]
      id: Identifier[6,7] name="s"
      init: TemplateLiteral[10,40]
        quasis[0]: TemplateElement[11,11] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[39,39] value={"raw":"","cooked":""} tail
        expressions: CallExpression[13,38]
          callee: ArrowFunctionExpression[14,35]
            body: BlockStatement[20,35]
              body: ReturnStatement[22,33]
                argument: Literal[29,32] value="}" raw="\"}\""
  body[1]: ImportDeclaration[42,55]
    source: Literal[49,54] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = `${(() => "}")()}`;
import "./a";
```

## prints {"mode":"minify"}: code

```
const s=`${(()=>"}")()}`;import"./a";
```

## prints {"mode":"copy"}: code

```
const s = `${(() => { return "}"; })()}`; import "./a";
```
