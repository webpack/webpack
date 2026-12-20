## tokenizes: tokens

```
comment[0,94|2,92|0,2]/* import[96,102] name[103,109] name[110,111] name[112,116] string[117,122|118,121]="./x" end=123
```

## parses: tree

```
Program[0,123] sourceType="module"
  body: ImportDeclaration[96,122] phase="source"
    specifiers: ImportDefaultSpecifier[110,111]
      local: Identifier[110,111] name="x"
    source: Literal[117,122] value="./x" raw="\"./x\""
```

## prints {"mode":"beautify"}: code

```
import source x from "./x";
```

## prints {"mode":"minify"}: code

```
import source x from"./x";
```

## prints {"mode":"copy"}: code

```
/*
`sourcePhaseImports` ([proposal](https://github.com/tc39/proposal-source-phase-imports))
*/

import source x from "./x"

```
