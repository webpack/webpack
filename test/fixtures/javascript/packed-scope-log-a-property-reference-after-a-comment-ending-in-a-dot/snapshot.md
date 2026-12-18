## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,23|19,22]="./a" ;[23,24] export[25,31] const[32,37] name[38,42] =[43,44] [[45,46] comment[48,59|50,59|48,50]// name[61,62] ][63,64] ;[64,65] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ImportDeclaration[0,24]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    source: Literal[18,23] value="./a" raw="\"./a\""
  body[1]: ExportNamedDeclaration[25,65]
    declaration: VariableDeclaration[32,65] kind="const"
      declarations: VariableDeclarator[38,64]
        id: Identifier[38,42] name="list"
        init: ArrayExpression[45,64]
          elements: Identifier[61,62] name="a"
```

## prints {"mode":"beautify"}: code

```
import { a } from "./a";
export const list = [a];
```

## prints {"mode":"minify"}: code

```
import{a}from"./a";export const list=[a];
```

## prints {"mode":"copy"}: code

```
import { a } from "./a";
export const list = [
	// the end.
	a
];

```
