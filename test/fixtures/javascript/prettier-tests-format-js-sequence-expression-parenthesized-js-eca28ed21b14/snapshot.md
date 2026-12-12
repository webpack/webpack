## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] comment[15,22|17,20|15,17]/* ([25,26] comment[31,38|33,36|31,33]/* ([43,44] comment[51,58|53,56|51,53]/* name[65,70] comment[77,84|79,82|77,79]/* )[89,90] comment[95,102|97,100|95,97]/* ,[107,108] comment[113,120|115,118|113,115]/* ([125,126] comment[133,140|135,138|133,135]/* name[147,151] comment[158,165|160,163|158,160]/* )[170,171] comment[176,183|178,181|176,178]/* )[186,187] comment[190,198|192,196|190,192]/* )[199,200] ;[200,201] end=202
```

## parses: tree

```
Program[0,202] sourceType="module"
  body: ExpressionStatement[0,201]
    expression: CallExpression[0,200]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: SequenceExpression[43,171]
        expressions[0]: Identifier[65,70] name="first"
        expressions[1]: Identifier[147,151] name="last"
```

## prints {"mode":"beautify"}: code

```
console.log((first, last));
```

## prints {"mode":"minify"}: code

```
console.log((first,last));
```

## prints {"mode":"copy"}: code

```
console.log(
  /* 1 */
  (
    /* 2 */
    (
      /* 3 */
      first
      /* 4 */
    )
    /* 5 */
    ,
    /* 6 */
    (
      /* 7 */
      last
      /* 8 */
    )
    /* 9 */
  )
  /* 10 */
);

```
