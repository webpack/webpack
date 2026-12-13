## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,23|19,22]="./a" ;[23,24] function[25,33] name[34,35] ([35,36] name[36,37] )[37,38] {[39,40] return[41,47] name[48,49] +/-[50,51] name[52,53] ;[53,54] }[55,56] export[57,63] const[64,69] name[70,71] =[72,73] name[74,75] ([75,76] name[76,77] )[77,78] ;[78,79] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body[0]: ImportDeclaration[0,24]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    source: Literal[18,23] value="./a" raw="\"./a\""
  body[1]: FunctionDeclaration[25,56]
    id: Identifier[34,35] name="f"
    params: Identifier[36,37] name="x"
    body: BlockStatement[39,56]
      body: ReturnStatement[41,54]
        argument: BinaryExpression[48,53] operator="+"
          left: Identifier[48,49] name="a"
          right: Identifier[52,53] name="x"
  body[2]: ExportNamedDeclaration[57,79]
    declaration: VariableDeclaration[64,79] kind="const"
      declarations: VariableDeclarator[70,78]
        id: Identifier[70,71] name="b"
        init: CallExpression[74,78]
          callee: Identifier[74,75] name="f"
          arguments: Identifier[76,77] name="a"
```

## prints {"mode":"beautify"}: code

```
import { a } from "./a";
function f(x) {
  return a + x;
}
export const b = f(a);
```

## prints {"mode":"minify"}: code

```
import{a}from"./a";function f(x){return a+x}export const b=f(a);
```

## prints {"mode":"copy"}: code

```
import { a } from "./a";
function f(x) { return a + x; }
export const b = f(a);

```
