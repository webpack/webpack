## tokenizes: tokens

```
import[0,6] {[7,8] name[9,14] }[15,16] name[17,21] string[22,32|23,31]="external" ;[32,33] function[34,42] name[43,59] ([59,60] )[60,61] {[62,63] name[65,69] ([69,70] string[70,77|71,76]="value" )[77,78] ;[78,79] }[80,81] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body[0]: ImportDeclaration[0,33]
    specifiers: ImportSpecifier[9,14]
      imported: Identifier[9,14] name="value"
      local: Identifier[9,14] name="value"
    source: Literal[22,32] value="external" raw="\"external\""
  body[1]: FunctionDeclaration[34,81]
    id: Identifier[43,59] name="unreadImportEval"
    body: BlockStatement[62,81]
      body: ExpressionStatement[65,79]
        expression: CallExpression[65,78]
          callee: Identifier[65,69] name="eval"
          arguments: Literal[70,77] value="value" raw="\"value\""
```

## prints {"mode":"beautify"}: code

```
import { value } from "external";
function unreadImportEval() {
  eval("value");
}
```

## prints {"mode":"minify"}: code

```
import{value}from"external";function unreadImportEval(){eval("value")}
```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{},"mangle":false}: code

```
import"external";
```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{},"mangle":true}: code

```
import"external";
```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{"unused":false},"mangle":true}: code

```
import{value}from"external";function unreadImportEval(){eval(`value`)}
```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{"topRetain":["unreadImportEval"]},"mangle":true}: code

```
import{value}from"external";function unreadImportEval(){eval(`value`)}
```

## prints {"mode":"copy"}: code

```
import { value } from "external";
function unreadImportEval() {
	eval("value");
}

```

## prints {"mode":"minify","compress":{"topRetain":["unreadImportEval"]},"mangle":false,"module":true,"ecma":2020}: code

```
import{value}from"external";function unreadImportEval(){eval(`value`)}
```
