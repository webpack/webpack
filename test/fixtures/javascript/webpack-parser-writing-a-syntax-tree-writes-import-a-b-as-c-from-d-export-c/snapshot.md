## tokenizes: tokens

```
import[0,6] name[7,8] ,[8,9] {[10,11] name[12,13] name[14,16] name[17,18] }[19,20] name[21,25] string[26,29|27,28]="d" ;[29,30] export[31,37] {[38,39] name[40,41] }[42,43] ;[43,44] export[45,51] default[52,59] ([60,61] name[61,62] )[62,63] =>[64,66] name[67,68] ;[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: ImportDeclaration[0,30]
    specifiers[0]: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    specifiers[1]: ImportSpecifier[12,18]
      imported: Identifier[12,13] name="b"
      local: Identifier[17,18] name="c"
    source: Literal[26,29] value="d" raw="\"d\""
  body[1]: ExportNamedDeclaration[31,44]
    specifiers: ExportSpecifier[40,41]
      local: Identifier[40,41] name="c"
      exported: Identifier[40,41] name="c"
  body[2]: ExportDefaultDeclaration[45,69]
    declaration: ArrowFunctionExpression[60,68] expression
      params: Identifier[61,62] name="e"
      body: Identifier[67,68] name="e"
```

## prints {"mode":"beautify"}: code

```
import a, { b as c } from "d";
export { c };
export default (e) => e;
```

## prints {"mode":"minify"}: code

```
import a,{b as c}from"d";export{c};export default e=>e;
```

## prints {"mode":"copy"}: code

```
import a, { b as c } from "d"; export { c }; export default (e) => e;
```
