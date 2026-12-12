## tokenizes: tokens

```
import[0,6] {[7,8] name[9,12] }[13,14] name[15,19] string[20,25|21,24]="bar" comment[27,50|29,48|27,29]/* export[51,57] default[58,65] {[66,67] }[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: ImportDeclaration[0,25]
    specifiers: ImportSpecifier[9,12]
      imported: Identifier[9,12] name="foo"
      local: Identifier[9,12] name="foo"
    source: Literal[20,25] value="bar" raw="\"bar\""
  body[1]: ExportDefaultDeclaration[51,69]
    declaration: ObjectExpression[66,69]
```

## prints {"mode":"beautify"}: code

```
import { foo } from "bar";
export default {};
```

## prints {"mode":"minify"}: code

```
import{foo}from"bar";export default{};
```

## prints {"mode":"copy"}: code

```
import { foo } from "bar"

/**
 * lost comment
 */
export default {
}

```
