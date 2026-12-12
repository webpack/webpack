## tokenizes: tokens

```
([0,1] name[1,6] ?[9,10] name[11,17] .[17,18] name[18,30] ([30,31] this[31,35] .[35,36] name[36,47] )[47,48] :[51,52] name[53,59] .[59,60] name[60,72] ([72,73] this[73,77] .[77,78] name[78,89] )[89,90] )[90,91] .[92,93] name[93,97] ;[97,98] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body: ExpressionStatement[0,98]
    expression: MemberExpression[0,97]
      object: ConditionalExpression[1,90]
        test: Identifier[1,6] name="valid"
        consequent: CallExpression[11,48]
          callee: MemberExpression[11,30]
            object: Identifier[11,17] name="helper"
            property: Identifier[18,30] name="responseBody"
          arguments: MemberExpression[31,47]
            object: ThisExpression[31,35]
            property: Identifier[36,47] name="currentUser"
        alternate: CallExpression[53,90]
          callee: MemberExpression[53,72]
            object: Identifier[53,59] name="helper"
            property: Identifier[60,72] name="responseBody"
          arguments: MemberExpression[73,89]
            object: ThisExpression[73,77]
            property: Identifier[78,89] name="defaultUser"
      property: Identifier[93,97] name="prop"
```

## prints {"mode":"beautify"}: code

```
(
  valid ? helper.responseBody(this.currentUser) : helper.responseBody(
    this.defaultUser
  )
).prop;
```

## prints {"mode":"minify"}: code

```
(valid?helper.responseBody(this.currentUser):helper.responseBody(this.defaultUser)).prop;
```

## prints {"mode":"copy"}: code

```
(valid
  ? helper.responseBody(this.currentUser)
  : helper.responseBody(this.defaultUser))
.prop;

```
