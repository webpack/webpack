## tokenizes: tokens

```
export[7,13] {[14,15] name[16,21] name[22,24] default[25,32] }[33,34] name[35,39] string[40,50|41,49]="test-dep" ;[50,51] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ExportNamedDeclaration[7,51]
    specifiers: ExportSpecifier[16,32]
      local: Identifier[16,21] name="hello"
      exported: Identifier[25,32] name="default"
    source: Literal[40,50] value="test-dep" raw="\"test-dep\""
```

## prints {"mode":"beautify"}: code

```
export { hello as default } from "test-dep";
```

## prints {"mode":"minify"}: code

```
export{hello as default}from"test-dep";
```

## prints {"mode":"copy"}: code

```

      export { hello as default } from "test-dep";
    
```
