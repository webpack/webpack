## tokenizes: tokens

```
export[7,13] *[14,15] name[16,20] string[21,31|22,30]="external" ;[31,32] import[39,45] *[46,47] name[48,50] name[51,53] name[54,58] string[59,70|60,69]="external2" ;[70,71] export[78,84] {[85,86] name[87,88] name[89,91] name[92,93] }[94,95] name[96,100] string[101,112|102,111]="external3" ;[112,113] export[120,126] {[127,128] name[129,131] }[132,133] ;[133,134] end=139
```

## parses: tree

```
Program[0,139] sourceType="module"
  body[0]: ExportAllDeclaration[7,32]
    source: Literal[21,31] value="external" raw="'external'"
  body[1]: ImportDeclaration[39,71]
    specifiers: ImportNamespaceSpecifier[46,53]
      local: Identifier[51,53] name="ns"
    source: Literal[59,70] value="external2" raw="'external2'"
  body[2]: ExportNamedDeclaration[78,113]
    specifiers: ExportSpecifier[87,93]
      local: Identifier[87,88] name="a"
      exported: Identifier[92,93] name="b"
    source: Literal[101,112] value="external3" raw="'external3'"
  body[3]: ExportNamedDeclaration[120,134]
    specifiers: ExportSpecifier[129,131]
      local: Identifier[129,131] name="ns"
      exported: Identifier[129,131] name="ns"
```

## prints {"mode":"beautify"}: code

```
export * from "external";
import * as ns from "external2";
export { a as b } from "external3";
export { ns };
```

## prints {"mode":"minify"}: code

```
export*from"external";import*as ns from"external2";export{a as b}from"external3";export{ns};
```

## prints {"mode":"copy"}: code

```

      export * from 'external';
      import * as ns from 'external2';
      export { a as b } from 'external3';
      export { ns };
    
```
