## tokenizes: tokens

```
import[0,6] name[8,11] ,[12,13] {[14,15] name[15,20] }[20,21] name[23,27] string[31,34|32,33]="x" export[36,42] *[43,44] name[46,50] string[53,56|54,55]="d" export[58,64] const[68,73] name[75,76] =[79,80] num[82,84] export[86,92] default[95,102] num[106,108] end=110
```

## parses: tree

```
Program[0,110] sourceType="module"
  body[0]: ImportDeclaration[0,34]
    specifiers[0]: ImportDefaultSpecifier[8,11]
      local: Identifier[8,11] name="def"
    specifiers[1]: ImportSpecifier[15,20]
      imported: Identifier[15,20] name="named"
      local: Identifier[15,20] name="named"
    source: Literal[31,34] value="x" raw="'x'"
  body[1]: ExportAllDeclaration[36,56]
    source: Literal[53,56] value="d" raw="'d'"
  body[2]: ExportNamedDeclaration[58,84]
    declaration: VariableDeclaration[68,84] kind="const"
      declarations: VariableDeclarator[75,84]
        id: Identifier[75,76] name="x"
        init: Literal[82,84] value=42 raw="42"
  body[3]: ExportDefaultDeclaration[86,108]
    declaration: Literal[106,108] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
import def, { named } from "x";

export * from "d";

export const x = 42;

export default 42;
```

## prints {"mode":"minify"}: code

```
import def,{named}from"x";export*from"d";export const x=42;export default 42;
```

## prints {"mode":"copy"}: code

```
import  def , {named}  from    'x'

export *  from   'd'

export    const  x
  =  42

export   default    42


```
