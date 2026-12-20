## tokenizes: tokens

```
import[6,12] name[13,16] name[17,21] string[22,32|23,31]="./lib.js" ;[32,33] function[45,53] name[54,64] ([64,65] )[65,66] {[67,68] return[69,75] string[76,81|77,80]="foo" ;[81,82] }[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: ImportDeclaration[6,33]
    specifiers: ImportDefaultSpecifier[13,16]
      local: Identifier[13,16] name="lib"
    source: Literal[22,32] value="./lib.js" raw="'./lib.js'"
  body[1]: FunctionDeclaration[45,84]
    id: Identifier[54,64] name="myFunction"
    body: BlockStatement[67,84]
      body: ReturnStatement[69,82]
        argument: Literal[76,81] value="foo" raw="'foo'"
```

## prints {"mode":"beautify"}: code

```
import lib from "./lib.js";

function myFunction() {
  return "foo";
}
```

## prints {"mode":"minify"}: code

```
import lib from"./lib.js";function myFunction(){return"foo"}
```

## prints {"mode":"copy"}: code

```
      import lib from './lib.js';
  
        function myFunction() { return 'foo'; }

```
