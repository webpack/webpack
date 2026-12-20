## tokenizes: tokens

```
export[7,13] *[14,15] name[16,18] name[19,20] name[21,25] string[26,34|27,33]="./asdf" ;[34,35] export[42,48] *[49,50] name[52,54] name[56,58] name[59,63] string[64,69|65,68]="./g" ;[69,70] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: ExportAllDeclaration[7,35]
    exported: Identifier[19,20] name="X"
    source: Literal[26,34] value="./asdf" raw="'./asdf'"
  body[1]: ExportAllDeclaration[42,70]
    exported: Identifier[56,58] name="yy"
    source: Literal[64,69] value="./g" raw="'./g'"
```

## prints {"mode":"beautify"}: code

```
export * as X from "./asdf";
export * as yy from "./g";
```

## prints {"mode":"minify"}: code

```
export*as X from"./asdf";export*as yy from"./g";
```

## prints {"mode":"copy"}: code

```

      export * as X from './asdf';
      export *  as  yy from './g';
    
```
