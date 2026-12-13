## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,23|19,22]="./a" ;[23,24] export[25,31] const[32,37] name[38,39] =[40,41] name[42,43] .[43,44] class[44,49] ;[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: ImportDeclaration[0,24]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    source: Literal[18,23] value="./a" raw="\"./a\""
  body[1]: ExportNamedDeclaration[25,50]
    declaration: VariableDeclaration[32,50] kind="const"
      declarations: VariableDeclarator[38,49]
        id: Identifier[38,39] name="b"
        init: MemberExpression[42,49]
          object: Identifier[42,43] name="a"
          property: Identifier[44,49] name="class"
```

## prints {"mode":"beautify"}: code

```
import { a } from "./a";
export const b = a.class;
```

## prints {"mode":"minify"}: code

```
import{a}from"./a";export const b=a.class;
```

## prints {"mode":"copy"}: code

```
import { a } from "./a";
export const b = a.class;

```
