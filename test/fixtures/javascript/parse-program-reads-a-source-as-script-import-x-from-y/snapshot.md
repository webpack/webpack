## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="y" end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ImportDeclaration[0,17]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="x"
    source: Literal[14,17] value="y" raw="\"y\""
```

## prints {"mode":"beautify"}: code

```
import x from "y";
```

## prints {"mode":"minify"}: code

```
import x from"y";
```

## parses {"options":{"sourceType":"script"}}: tree

```
undefined
```

## parses {"options":{"sourceType":"script"}}: errors

```
error[0,6]:import-outside-module
```

## parses {"options":{"sourceType":"event-handler"}}: tree

```
undefined
```

## parses {"options":{"sourceType":"event-handler"}}: errors

```
error[0,6]:import-outside-module
```

## parses {"options":{"sourceType":"commonjs"}}: tree

```
undefined
```

## parses {"options":{"sourceType":"commonjs"}}: errors

```
error[0,6]:import-outside-module
```

## prints {"mode":"copy"}: code

```
import x from "y"
```
