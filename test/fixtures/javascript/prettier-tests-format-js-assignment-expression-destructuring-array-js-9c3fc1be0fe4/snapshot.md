## tokenizes: tokens

```
const[0,5] [[6,7] name[10,15] =[15,16] name[17,26] ,[26,27] name[30,36] =[36,37] name[38,48] ,[48,49] name[52,60] =[60,61] name[62,74] ,[74,75] ][76,77] =[78,79] name[80,91] ([91,92] name[92,100] ,[100,101] name[102,115] ([115,116] name[116,123] )[123,124] )[124,125] ;[125,126] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body: VariableDeclaration[0,126] kind="const"
    declarations: VariableDeclarator[6,125]
      id: ArrayPattern[6,77]
        elements[0]: AssignmentPattern[10,26]
          left: Identifier[10,15] name="width"
          right: Identifier[17,26] name="nextWidth"
        elements[1]: AssignmentPattern[30,48]
          left: Identifier[30,36] name="height"
          right: Identifier[38,48] name="nextHeight"
        elements[2]: AssignmentPattern[52,74]
          left: Identifier[52,60] name="baseline"
          right: Identifier[62,74] name="nextBaseline"
      init: CallExpression[80,125]
        callee: Identifier[80,91] name="measureText"
        arguments[0]: Identifier[92,100] name="nextText"
        arguments[1]: CallExpression[102,124]
          callee: Identifier[102,115] name="getFontString"
          arguments: Identifier[116,123] name="element"
```

## prints {"mode":"beautify"}: code

```
const [width = nextWidth, height = nextHeight, baseline = nextBaseline] =
  measureText(nextText, getFontString(element));
```

## prints {"mode":"minify"}: code

```
const[width=nextWidth,height=nextHeight,baseline=nextBaseline]=measureText(nextText,getFontString(element));
```

## prints {"mode":"copy"}: code

```
const [
  width= nextWidth,
  height= nextHeight,
  baseline= nextBaseline,
] = measureText(nextText, getFontString(element));

```
