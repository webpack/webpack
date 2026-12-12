## tokenizes: tokens

```
var[0,3] name[4,38] =[39,40] name[41,60] ([60,61] comment[61,73|63,71|61,63]/* string[74,81|75,80]="react" )[81,82] ;[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body: VariableDeclaration[0,83] kind="var"
    declarations: VariableDeclarator[4,82]
      id: Identifier[4,38] name="react__WEBPACK_IMPORTED_MODULE_0__"
      init: CallExpression[41,82]
        callee: Identifier[41,60] name="__webpack_require__"
        arguments: Literal[74,81] value="react" raw="\"react\""
```

## prints {"mode":"beautify"}: code

```
var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("react");
```

## prints {"mode":"minify"}: code

```
var react__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("react");
```

## prints {"mode":"beautify","format":{"comments":"some"},"printWidth":40}: code

```
var react__WEBPACK_IMPORTED_MODULE_0__ =
  __webpack_require__(
    /*! react */"react"
  );
```

## prints {"mode":"beautify","format":{"comments":"some"},"printWidth":80}: code

```
var react__WEBPACK_IMPORTED_MODULE_0__ =
  __webpack_require__(/*! react */"react");
```

## prints {"mode":"beautify","format":{"comments":"some"},"printWidth":120}: code

```
var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */"react");
```

## prints {"mode":"copy"}: code

```
var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");

```
