## tokenizes: tokens

```
name[0,56] =[57,58] name[61,103] ;[103,104] name[106,162] =[163,164] string[167,213|168,212]="a very long string for illustrative purposes" .[213,214] name[214,220] ;[220,221] name[223,279] =[280,281] name[284,326] ([326,327] )[327,328] ;[328,329] name[331,387] =[388,389] name[392,434] .[434,435] name[435,441] ;[441,442] name[444,500] =[501,502] name[505,547] +/-[548,549] num[550,551] ;[551,552] end=554
```

## parses: tree

```
Program[0,554] sourceType="module"
  body[0]: ExpressionStatement[0,104]
    expression: AssignmentExpression[0,103] operator="="
      left: Identifier[0,56] name="aParticularlyLongAndObnoxiousNameForIllustrativePurposes"
      right: Identifier[61,103] name="anotherVeryLongNameForIllustrativePurposes"
  body[1]: ExpressionStatement[106,221]
    expression: AssignmentExpression[106,220] operator="="
      left: Identifier[106,162] name="aParticularlyLongAndObnoxiousNameForIllustrativePurposes"
      right: MemberExpression[167,220]
        object: Literal[167,213] value="a very long string for illustrative purposes" raw="'a very long string for illustrative purposes'"
        property: Identifier[214,220] name="length"
  body[2]: ExpressionStatement[223,329]
    expression: AssignmentExpression[223,328] operator="="
      left: Identifier[223,279] name="aParticularlyLongAndObnoxiousNameForIllustrativePurposes"
      right: CallExpression[284,328]
        callee: Identifier[284,326] name="anotherVeryLongNameForIllustrativePurposes"
  body[3]: ExpressionStatement[331,442]
    expression: AssignmentExpression[331,441] operator="="
      left: Identifier[331,387] name="aParticularlyLongAndObnoxiousNameForIllustrativePurposes"
      right: MemberExpression[392,441]
        object: Identifier[392,434] name="anotherVeryLongNameForIllustrativePurposes"
        property: Identifier[435,441] name="length"
  body[4]: ExpressionStatement[444,552]
    expression: AssignmentExpression[444,551] operator="="
      left: Identifier[444,500] name="aParticularlyLongAndObnoxiousNameForIllustrativePurposes"
      right: BinaryExpression[505,551] operator="+"
        left: Identifier[505,547] name="anotherVeryLongNameForIllustrativePurposes"
        right: Literal[550,551] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
aParticularlyLongAndObnoxiousNameForIllustrativePurposes =
  anotherVeryLongNameForIllustrativePurposes;

aParticularlyLongAndObnoxiousNameForIllustrativePurposes =
  "a very long string for illustrative purposes".length;

aParticularlyLongAndObnoxiousNameForIllustrativePurposes =
  anotherVeryLongNameForIllustrativePurposes();

aParticularlyLongAndObnoxiousNameForIllustrativePurposes =
  anotherVeryLongNameForIllustrativePurposes.length;

aParticularlyLongAndObnoxiousNameForIllustrativePurposes =
  anotherVeryLongNameForIllustrativePurposes + 1;
```

## prints {"mode":"minify"}: code

```
aParticularlyLongAndObnoxiousNameForIllustrativePurposes=anotherVeryLongNameForIllustrativePurposes;aParticularlyLongAndObnoxiousNameForIllustrativePurposes="a very long string for illustrative purposes".length;aParticularlyLongAndObnoxiousNameForIllustrativePurposes=anotherVeryLongNameForIllustrativePurposes();aParticularlyLongAndObnoxiousNameForIllustrativePurposes=anotherVeryLongNameForIllustrativePurposes.length;aParticularlyLongAndObnoxiousNameForIllustrativePurposes=anotherVeryLongNameForIllustrativePurposes+1;
```

## prints {"mode":"copy"}: code

```
aParticularlyLongAndObnoxiousNameForIllustrativePurposes =
  anotherVeryLongNameForIllustrativePurposes;

aParticularlyLongAndObnoxiousNameForIllustrativePurposes =
  'a very long string for illustrative purposes'.length;

aParticularlyLongAndObnoxiousNameForIllustrativePurposes =
  anotherVeryLongNameForIllustrativePurposes();

aParticularlyLongAndObnoxiousNameForIllustrativePurposes =
  anotherVeryLongNameForIllustrativePurposes.length;

aParticularlyLongAndObnoxiousNameForIllustrativePurposes =
  anotherVeryLongNameForIllustrativePurposes + 1;


```
