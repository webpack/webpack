## tokenizes: tokens

```
export[0,6] default[7,14] string[15,18|16,17]="x" ==/!=/===/!==[19,21] ([22,23] class[23,28] {[29,30] }[30,31] )[31,32] ;[32,33] export[34,40] const[41,46] name[47,53] =[54,55] num[56,57] ;[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,33]
    declaration: BinaryExpression[15,32] operator="=="
      left: Literal[15,18] value="x" raw="\"x\""
      right: ClassExpression[23,31]
        body: ClassBody[29,31]
  body[1]: ExportNamedDeclaration[34,58]
    declaration: VariableDeclaration[41,58] kind="const"
      declarations: VariableDeclarator[47,57]
        id: Identifier[47,53] name="marker"
        init: Literal[56,57] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export default "x" == class {};
export const marker = 1;
```

## prints {"mode":"minify"}: code

```
export default"x"==class{};export const marker=1;
```

## prints {"mode":"minify","module":true,"compress":{"evaluate":false},"mangle":false}: code

```
export default(class{})=="x";export const marker=1;
```

## prints {"mode":"copy"}: code

```
export default "x" == (class {});
export const marker = 1;

```
