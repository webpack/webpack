## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="m" ;[17,18] name[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body[0]: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="m" raw="\"m\""
  body[1]: ExpressionStatement[18,20]
    expression: Identifier[18,19] name="a"
```

## prints {"mode":"beautify"}: code

```
import a from "m";
a;
```

## prints {"mode":"minify"}: code

```
import a from"m";a;
```

## prints {"mode":"copy"}: code

```
import a from "m";a;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"insert","args":[{"Field":"specifiers"},"b as c"]}]}}: code

```
import a,{b as c}from"m";a;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"insert","args":[{"Field":"specifiers"},"b as c"]}]}}: visits

```
ImportDeclaration[0,18] !insert
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"insert","args":[{"Field":"specifiers"},"* as ns"]}]}}: code

```
import a,*as ns from"m";a;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"insert","args":[{"Field":"specifiers"},"* as ns"]}]}}: visits

```
ImportDeclaration[0,18] !insert
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"insert","args":[{"Field":"specifiers"},"* as ns"]},{"type":"ImportDeclaration","do":"insert","args":[{"Field":"specifiers"},"b"]}]}}: code

```
import a,*as ns from"m";a;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"insert","args":[{"Field":"specifiers"},"* as ns"]},{"type":"ImportDeclaration","do":"insert","args":[{"Field":"specifiers"},"b"]}]}}: visits

```
ImportDeclaration[0,18] !insert !insert: javascript syntax: an ImportDeclaration's specifiers take a default first, then a namespace or named ones, not both
```
