## tokenizes: tokens

```
name[0,4] .[4,5] name[5,8] ([8,9] ([12,13] comment[18,174|20,172|18,20]/* name[179,187] .[187,188] name[188,192] .[192,193] name[193,205] +/-[206,207] ([212,213] name[213,219] .[219,220] name[220,227] +/-[228,229] name[230,236] .[236,237] name[237,248] )[248,249] )[252,253] +/-[254,255] name[256,277] ,[277,278] num[281,282] ,[282,283] )[284,285] end=286
```

## parses: tree

```
Program[0,286] sourceType="module"
  body: ExpressionStatement[0,285]
    expression: CallExpression[0,285]
      callee: MemberExpression[0,8]
        object: Identifier[0,4] name="Math"
        property: Identifier[5,8] name="min"
      arguments[0]: BinaryExpression[12,277] operator="-"
        left: BinaryExpression[179,249] operator="-"
          left: MemberExpression[179,205]
            object: MemberExpression[179,192]
              object: Identifier[179,187] name="document"
              property: Identifier[188,192] name="body"
            property: Identifier[193,205] name="scrollHeight"
          right: BinaryExpression[213,248] operator="+"
            left: MemberExpression[213,227]
              object: Identifier[213,219] name="window"
              property: Identifier[220,227] name="scrollY"
            right: MemberExpression[230,248]
              object: Identifier[230,236] name="window"
              property: Identifier[237,248] name="innerHeight"
        right: Identifier[256,277] name="devsite_footer_height"
      arguments[1]: Literal[281,282] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
Math.min(
  document.body.scrollHeight - (window.scrollY + window.innerHeight) -
    devsite_footer_height,
  0
);
```

## prints {"mode":"minify"}: code

```
Math.min(document.body.scrollHeight-(window.scrollY+window.innerHeight)-devsite_footer_height,0);
```

## prints {"mode":"copy"}: code

```
Math.min(
  (
    /* $FlowFixMe(>=0.38.0 site=www) - Flow error detected during the
     * deployment of v0.38.0. To see the error, remove this comment and
     * run flow */
    document.body.scrollHeight -
    (window.scrollY + window.innerHeight)
  ) - devsite_footer_height,
  0,
)

```
