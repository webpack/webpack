## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,23|19,22]="./a" ;[23,24] if[25,27] ([28,29] false[29,34] )[34,35] {[36,37] const[39,44] name[45,46] =[47,48] name[49,50] ;[50,51] name[53,54] ([54,55] name[55,56] )[56,57] ;[57,58] }[59,60] var[61,64] name[65,66] =[67,68] num[69,70] ;[70,71] export[72,78] {[79,80] name[81,82] }[83,84] ;[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: ImportDeclaration[0,24]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    source: Literal[18,23] value="./a" raw="\"./a\""
  body[1]: IfStatement[25,60]
    test: Literal[29,34] value=false raw="false"
    consequent: BlockStatement[36,60]
      body[0]: VariableDeclaration[39,51] kind="const"
        declarations: VariableDeclarator[45,50]
          id: Identifier[45,46] name="b"
          init: Identifier[49,50] name="a"
      body[1]: ExpressionStatement[53,58]
        expression: CallExpression[53,57]
          callee: Identifier[53,54] name="f"
          arguments: Identifier[55,56] name="b"
  body[2]: VariableDeclaration[61,71] kind="var"
    declarations: VariableDeclarator[65,70]
      id: Identifier[65,66] name="c"
      init: Literal[69,70] value=1 raw="1"
  body[3]: ExportNamedDeclaration[72,85]
    specifiers: ExportSpecifier[81,82]
      local: Identifier[81,82] name="c"
      exported: Identifier[81,82] name="c"
```

## prints {"mode":"beautify"}: code

```
import { a } from "./a";
if (false) {
  const b = a;
  f(b);
}
var c = 1;
export { c };
```

## prints {"mode":"minify"}: code

```
import{a}from"./a";if(false){const b=a;f(b)}var c=1;export{c};
```

## prints {"mode":"copy"}: code

```
import { a } from "./a";
if (false) {
	const b = a;
	f(b);
}
var c = 1;
export { c };

```
