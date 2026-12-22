## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="x" ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import a from "x";
```

## prints {"mode":"minify"}: code

```
import a from"x";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"insert","args":[{"Field":"attributes"},"type: \"json\""]}]}}: code

```
import a from"x"with{type:"json"};
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"insert","args":[{"Field":"attributes"},"type: \"json\""]}]}}: visits

```
ImportDeclaration[0,18] !insert
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"replace","with":"\"y\""}]}}: code

```
import a from"y";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"replace","with":"\"y\""}]}}: visits

```
Literal[14,17] !replace
Literal[14,14]
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"replace","with":"1"}]}}: code

```
import a from"x";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"replace","with":"1"}]}}: visits

```
Literal[14,17] !replace: javascript syntax: an ImportDeclaration's source holds a string
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[5]}]}}: code

```
import a from"x";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[5]}]}}: visits

```
Literal[14,17] !setValue: javascript syntax: an ImportDeclaration's source holds a string
```
