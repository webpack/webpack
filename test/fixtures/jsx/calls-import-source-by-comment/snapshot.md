## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: ImportDeclaration[39,65]
    specifiers: ImportDefaultSpecifier[46,51]
      local: Identifier[46,51] name="other"
    source: Literal[57,64] value="other" raw="\"other\""
  body[1]: VariableDeclaration[66,114] kind="const"
    declarations: VariableDeclarator[72,113]
      id: Identifier[72,77] name="calls"
      init: ArrayExpression[80,113]
        elements[0]: JSXElement[81,86]
          openingElement: JSXOpeningElement[81,86] selfClosing
            name: JSXIdentifier[82,83] name="a"
        elements[1]: JSXElement[88,112]
          openingElement: JSXOpeningElement[88,112] selfClosing
            name: JSXIdentifier[89,90] name="a"
            attributes[0]: JSXSpreadAttribute[91,101]
              argument: Identifier[95,100] name="other"
            attributes[1]: JSXAttribute[102,109]
              name: JSXIdentifier[102,105] name="key"
              value: Literal[106,109] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
import other from "other";
const calls = [<a />, <a {...other} key="b" />];
```

## prints {"mode":"minify"}: code

```
import other from"other";const calls=[<a/>,<a{...other}key="b"/>];
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import other from "other";
import { jsx as _jsx } from "@scope/elements/jsx-runtime";
import { createElement as _createElement } from "@scope/elements";
const calls = [_jsx("a", {}), _createElement("a", { ...other, key: "b" })];
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
import other from"other";import{jsx as _jsx}from"@scope/elements/jsx-runtime";import{createElement as _createElement}from"@scope/elements";const calls=[_jsx("a",{}),_createElement("a",{...other,key:"b"})];
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import other from"other";import{jsxDEV as _jsxDEV}from"@scope/elements/jsx-dev-runtime";import{createElement as _createElement}from"@scope/elements";const calls=[_jsxDEV("a",{},void 0,false),_createElement("a",{...other,key:"b"})];
```
