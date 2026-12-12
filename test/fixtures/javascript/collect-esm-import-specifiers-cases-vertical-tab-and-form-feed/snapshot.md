## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,19|15,18]="./a" ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ImportDeclaration[0,20]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,19] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import a from "./a";
```

## prints {"mode":"minify"}: code

```
import a from"./a";
```

## prints {"mode":"copy"}: code

```
"import\u000ba\ffrom \"./a\";"
```
