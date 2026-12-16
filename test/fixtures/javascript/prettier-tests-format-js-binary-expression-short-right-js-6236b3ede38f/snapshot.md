## tokenizes: tokens

```
this[0,4] .[4,5] name[5,23] &&[24,26] name[28,32] .[32,33] name[33,36] ([36,37] this[41,45] .[45,46] name[46,63] ([63,64] this[64,68] .[68,69] name[69,87] +/-[88,89] name[90,91] )[91,92] +/-[93,94] this[100,104] .[104,105] name[105,114] .[114,115] name[115,125] ([125,126] name[126,127] +/-[128,129] this[130,134] .[134,135] name[135,153] )[153,154] ,[154,155] )[157,158] </>/<=/>=[159,160] num[164,165] name[167,226] ([226,227] name[230,249] )[250,251] +/-[252,253] name[256,257] ;[257,258] const[260,265] name[266,285] =[286,287] name[288,305] .[305,306] name[306,313] ([313,314] name[317,346] .[346,347] name[347,352] ([352,353] string[353,356|354,355]="/" )[356,357] [[357,358] num[358,359] ][359,360] ,[360,361] )[362,363] ==/!=/===/!==[364,367] +/-[368,369] num[369,370] ;[370,371] name[373,387] .[387,388] name[388,394] ([394,395] name[395,408] =>[409,411] {[412,413] comment[416,422|418,422|416,418]// }[423,424] )[424,425] [[425,426] num[426,427] ][427,428] ||[429,431] null[432,436] ;[436,437] end=438
```

## parses: tree

```
Program[0,438] sourceType="module"
  body[0]: ExpressionStatement[0,165]
    expression: LogicalExpression[0,165] operator="&&"
      left: MemberExpression[0,23]
        object: ThisExpression[0,4]
        property: Identifier[5,23] name="_cumulativeHeights"
      right: BinaryExpression[28,165] operator=">"
        left: CallExpression[28,158]
          callee: MemberExpression[28,36]
            object: Identifier[28,32] name="Math"
            property: Identifier[33,36] name="abs"
          arguments: BinaryExpression[41,154] operator="-"
            left: CallExpression[41,92]
              callee: MemberExpression[41,63]
                object: ThisExpression[41,45]
                property: Identifier[46,63] name="_cachedItemHeight"
              arguments: BinaryExpression[64,91] operator="+"
                left: MemberExpression[64,87]
                  object: ThisExpression[64,68]
                  property: Identifier[69,87] name="_firstVisibleIndex"
                right: Identifier[90,91] name="i"
            right: CallExpression[100,154]
              callee: MemberExpression[100,125]
                object: MemberExpression[100,114]
                  object: ThisExpression[100,104]
                  property: Identifier[105,114] name="_provider"
                property: Identifier[115,125] name="fastHeight"
              arguments: BinaryExpression[126,153] operator="+"
                left: Identifier[126,127] name="i"
                right: MemberExpression[130,153]
                  object: ThisExpression[130,134]
                  property: Identifier[135,153] name="_firstVisibleIndex"
        right: Literal[164,165] value=1 raw="1"
  body[1]: ExpressionStatement[167,258]
    expression: BinaryExpression[167,257] operator="+"
      left: CallExpression[167,251]
        callee: Identifier[167,226] name="foooooooooooooooooooooooooooooooooooooooooooooooooooooooooo"
        arguments: Identifier[230,249] name="aaaaaaaaaaaaaaaaaaa"
      right: Identifier[256,257] name="a"
  body[2]: VariableDeclaration[260,371] kind="const"
    declarations: VariableDeclarator[266,370]
      id: Identifier[266,285] name="isPartOfPackageJSON"
      init: BinaryExpression[288,370] operator="!=="
        left: CallExpression[288,363]
          callee: MemberExpression[288,313]
            object: Identifier[288,305] name="dependenciesArray"
            property: Identifier[306,313] name="indexOf"
          arguments: MemberExpression[317,360] computed
            object: CallExpression[317,357]
              callee: MemberExpression[317,352]
                object: Identifier[317,346] name="dependencyWithOutRelativePath"
                property: Identifier[347,352] name="split"
              arguments: Literal[353,356] value="/" raw="'/'"
            property: Literal[358,359] value=0 raw="0"
        right: UnaryExpression[368,370] prefix operator="-"
          argument: Literal[369,370] value=1 raw="1"
  body[3]: ExpressionStatement[373,437]
    expression: LogicalExpression[373,436] operator="||"
      left: MemberExpression[373,428] computed
        object: CallExpression[373,425]
          callee: MemberExpression[373,394]
            object: Identifier[373,387] name="defaultContent"
            property: Identifier[388,394] name="filter"
          arguments: ArrowFunctionExpression[395,424]
            params: Identifier[395,408] name="defaultLocale"
            body: BlockStatement[412,424]
        property: Literal[426,427] value=0 raw="0"
      right: Literal[432,436] raw="null"
```

## prints {"mode":"beautify"}: code

```
this._cumulativeHeights &&
  Math.abs(
      this._cachedItemHeight(this._firstVisibleIndex + i) -
        this._provider.fastHeight(i + this._firstVisibleIndex)
    ) >
    1;

foooooooooooooooooooooooooooooooooooooooooooooooooooooooooo(
    aaaaaaaaaaaaaaaaaaa
  ) +
  a;

const isPartOfPackageJSON =
  dependenciesArray.indexOf(dependencyWithOutRelativePath.split("/")[0]) !== -1;

defaultContent.filter((defaultLocale) => {})[0] || null;
```

## prints {"mode":"minify"}: code

```
this._cumulativeHeights&&Math.abs(this._cachedItemHeight(this._firstVisibleIndex+i)-this._provider.fastHeight(i+this._firstVisibleIndex))>1;foooooooooooooooooooooooooooooooooooooooooooooooooooooooooo(aaaaaaaaaaaaaaaaaaa)+a;const isPartOfPackageJSON=dependenciesArray.indexOf(dependencyWithOutRelativePath.split("/")[0])!==-1;defaultContent.filter(defaultLocale=>{})[0]||null;
```

## prints {"mode":"copy"}: code

```
this._cumulativeHeights &&
 Math.abs(
   this._cachedItemHeight(this._firstVisibleIndex + i) -
     this._provider.fastHeight(i + this._firstVisibleIndex),
 ) >
   1

foooooooooooooooooooooooooooooooooooooooooooooooooooooooooo(
  aaaaaaaaaaaaaaaaaaa
) +
  a;

const isPartOfPackageJSON = dependenciesArray.indexOf(
  dependencyWithOutRelativePath.split('/')[0],
) !== -1;

defaultContent.filter(defaultLocale => {
  // ...
})[0] || null;

```
