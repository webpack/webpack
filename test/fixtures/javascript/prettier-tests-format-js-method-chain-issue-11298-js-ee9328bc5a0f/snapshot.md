## tokenizes: tokens

```
name[0,4] ([4,5] regexp[5,13|6,12]=/𠮟𠮟𠮟/ )[13,14] .[14,15] name[15,19] ([19,20] name[20,23] )[23,24] .[24,25] name[25,29] ([29,30] name[30,33] )[33,34] ;[34,35] name[37,41] ([41,42] regexp[42,47|43,46]=/叱叱叱/ )[47,48] .[48,49] name[49,53] ([53,54] name[54,57] )[57,58] .[58,59] name[59,63] ([63,64] name[64,67] )[67,68] ;[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: ExpressionStatement[0,35]
    expression: CallExpression[0,34]
      callee: MemberExpression[0,29]
        object: CallExpression[0,24]
          callee: MemberExpression[0,19]
            object: CallExpression[0,14]
              callee: Identifier[0,4] name="foo1"
              arguments: Literal[5,13] raw="/𠮟𠮟𠮟/"
            property: Identifier[15,19] name="foo2"
          arguments: Identifier[20,23] name="bar"
        property: Identifier[25,29] name="foo3"
      arguments: Identifier[30,33] name="baz"
  body[1]: ExpressionStatement[37,69]
    expression: CallExpression[37,68]
      callee: MemberExpression[37,63]
        object: CallExpression[37,58]
          callee: MemberExpression[37,53]
            object: CallExpression[37,48]
              callee: Identifier[37,41] name="foo1"
              arguments: Literal[42,47] raw="/叱叱叱/"
            property: Identifier[49,53] name="foo2"
          arguments: Identifier[54,57] name="bar"
        property: Identifier[59,63] name="foo3"
      arguments: Identifier[64,67] name="baz"
```

## prints {"mode":"beautify"}: code

```
foo1(/𠮟𠮟𠮟/).foo2(bar).foo3(baz);

foo1(/叱叱叱/).foo2(bar).foo3(baz);
```

## prints {"mode":"minify"}: code

```
foo1(/𠮟𠮟𠮟/).foo2(bar).foo3(baz);foo1(/叱叱叱/).foo2(bar).foo3(baz);
```

## prints {"mode":"copy"}: code

```
foo1(/𠮟𠮟𠮟/).foo2(bar).foo3(baz);

foo1(/叱叱叱/).foo2(bar).foo3(baz);

```
