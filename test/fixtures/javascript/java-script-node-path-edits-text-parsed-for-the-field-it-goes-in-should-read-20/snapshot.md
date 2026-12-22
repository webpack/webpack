## tokenizes: tokens

```
import[0,6] {[7,8] name[8,9] }[9,10] name[11,15] string[16,19|17,18]="x" ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ImportDeclaration[0,20]
    specifiers: ImportSpecifier[8,9]
      imported: Identifier[8,9] name="a"
      local: Identifier[8,9] name="a"
    source: Literal[16,19] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import { a } from "x";
```

## prints {"mode":"minify"}: code

```
import{a}from"x";
```

## prints {"mode":"copy"}: code

```
import {a} from "x";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"insert","args":[{"Field":"specifiers"},"\"b-c\" as b"]}]}}: code

```
import{a,"b-c"as b}from"x";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"insert","args":[{"Field":"specifiers"},"\"b-c\" as b"]}]}}: visits

```
ImportDeclaration[0,20] !insert
```
