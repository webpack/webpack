## tokenizes: tokens

```
name[0,13] =[14,15] name[16,30] +/-[31,32] name[33,92] ;[92,93] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body: ExpressionStatement[0,93]
    expression: AssignmentExpression[0,92] operator="="
      left: Identifier[0,13] name="abcdefghijklm"
      right: BinaryExpression[16,92] operator="+"
        left: Identifier[16,30] name="abcdefghijklmn"
        right: Identifier[33,92] name="__WEBPACK_MODULE_REFERENCE__0_5b2264656661756c74225d_call__"
```

## prints {"mode":"beautify"}: code

```
abcdefghijklm =
  abcdefghijklmn + __WEBPACK_MODULE_REFERENCE__0_5b2264656661756c74225d_call__;
```

## prints {"mode":"minify"}: code

```
abcdefghijklm=abcdefghijklmn+__WEBPACK_MODULE_REFERENCE__0_5b2264656661756c74225d_call__;
```

## prints {"mode":"copy"}: code

```
abcdefghijklm = abcdefghijklmn + __WEBPACK_MODULE_REFERENCE__0_5b2264656661756c74225d_call__;

```
