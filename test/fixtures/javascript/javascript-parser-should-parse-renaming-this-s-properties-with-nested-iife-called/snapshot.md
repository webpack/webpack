## tokenizes: tokens

```
comment[0,19|2,19|0,2]// !/~[24,25] function[25,33] ([34,35] )[35,36] {[37,38] comment[44,63|46,63|44,46]// !/~[69,70] function[70,78] ([79,80] )[80,81] {[82,83] comment[90,109|92,109|90,92]// this[116,120] .[120,121] name[121,124] ;[124,125] comment[132,151|134,151|132,134]// }[157,158] .[158,159] name[159,163] ([163,164] this[164,168] )[168,169] ;[169,170] }[175,176] .[176,177] name[177,181] ([181,182] name[182,185] )[185,186] ;[186,187] end=187
```

## parses: tree

```
Program[0,187] sourceType="module"
  body: ExpressionStatement[24,187]
    expression: UnaryExpression[24,186] prefix operator="!"
      argument: CallExpression[25,186]
        callee: MemberExpression[25,181]
          object: FunctionExpression[25,176]
            body: BlockStatement[37,176]
              body: ExpressionStatement[69,170]
                expression: UnaryExpression[69,169] prefix operator="!"
                  argument: CallExpression[70,169]
                    callee: MemberExpression[70,163]
                      object: FunctionExpression[70,158]
                        body: BlockStatement[82,158]
                          body: ExpressionStatement[116,125]
                            expression: MemberExpression[116,124]
                              object: ThisExpression[116,120]
                              property: Identifier[121,124] name="sub"
                      property: Identifier[159,163] name="call"
                    arguments: ThisExpression[164,168]
          property: Identifier[177,181] name="call"
        arguments: Identifier[182,185] name="ijk"
```

## prints {"mode":"beautify"}: code

```
!function () {
  !function () {
    this.sub;
  }.call(this);
}.call(ijk);
```

## prints {"mode":"minify"}: code

```
!function(){!function(){this.sub}.call(this)}.call(ijk);
```

## prints {"mode":"copy"}: code

```
// @ts-expect-error
				!function () {
					// @ts-expect-error
					!function () {
						// @ts-expect-error
						this.sub;
						// @ts-expect-error
					}.call(this);
				}.call(ijk);
```
