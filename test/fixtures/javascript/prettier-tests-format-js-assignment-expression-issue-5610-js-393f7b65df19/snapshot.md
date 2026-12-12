## tokenizes: tokens

```
comment[0,57|2,57|0,2]// comment[58,146|60,146|58,60]// comment[147,224|149,224|147,149]// const[225,230] {[231,232] name[232,244] ,[244,245] name[246,258] ,[258,259] name[260,272] }[272,273] =[274,275] name[278,290] ([290,291] name[291,303] ,[303,304] name[305,317] ,[317,318] name[319,331] )[331,332] ;[332,333] end=334
```

## parses: tree

```
Program[0,334] sourceType="module"
  body: VariableDeclaration[225,333] kind="const"
    declarations: VariableDeclarator[231,332]
      id: ObjectPattern[231,273]
        properties[0]: Property[232,244] shorthand kind="init"
          key: Identifier[232,244] name="qfwvfkwjdqgz"
          value: Identifier[232,244] name="qfwvfkwjdqgz"
        properties[1]: Property[246,258] shorthand kind="init"
          key: Identifier[246,258] name="bctsyljqucgz"
          value: Identifier[246,258] name="bctsyljqucgz"
        properties[2]: Property[260,272] shorthand kind="init"
          key: Identifier[260,272] name="xuodxhmgwwpw"
          value: Identifier[260,272] name="xuodxhmgwwpw"
      init: CallExpression[278,332]
        callee: Identifier[278,290] name="qbhtcuzxwedz"
        arguments[0]: Identifier[291,303] name="yrwimwkjeeiu"
        arguments[1]: Identifier[305,317] name="njwvozigdkfi"
        arguments[2]: Identifier[319,331] name="alvvjgkmnmhd"
```

## prints {"mode":"beautify"}: code

```
const { qfwvfkwjdqgz, bctsyljqucgz, xuodxhmgwwpw } =
  qbhtcuzxwedz(yrwimwkjeeiu, njwvozigdkfi, alvvjgkmnmhd);
```

## prints {"mode":"minify"}: code

```
const{qfwvfkwjdqgz,bctsyljqucgz,xuodxhmgwwpw}=qbhtcuzxwedz(yrwimwkjeeiu,njwvozigdkfi,alvvjgkmnmhd);
```

## prints {"mode":"copy"}: code

```
// Function call wrapping is not optimal for readability:
// Function names tend to get pushed to the right, whereas arguments end up on the left,
// creating a wide gap that the eyes have to cross in order to read the call.
const {qfwvfkwjdqgz, bctsyljqucgz, xuodxhmgwwpw} =
  qbhtcuzxwedz(yrwimwkjeeiu, njwvozigdkfi, alvvjgkmnmhd);

```
