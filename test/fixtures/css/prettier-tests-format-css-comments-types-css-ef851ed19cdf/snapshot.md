## tokenizes: tokens

```
comment[0,29|2,27|0,2]/* whitespace[29,31] comment[31,218|33,216|31,33]/* whitespace[218,220] comment[220,336|222,334|220,222]/* whitespace[336,338] comment[338,968|340,966|338,340]/* whitespace[968,970] comment[970,1036|972,1034|970,972]/* whitespace[1036,1038] comment[1038,1087|1040,1085|1038,1040]/* whitespace[1087,1089] comment[1089,1154|1091,1152|1089,1091]/* whitespace[1154,1155] end=1155
```

## parses: tree

```
Stylesheet[29,1155]
```

## prints {"mode":"beautify"}: code

```
/* This is a basic comment */

/* ==========================================================================
   This is a Section Comment
   ========================================================================== */

/*
   This is a sub-section comment
   ========================================================================== */

/**
 * Short description using Doxygen-style comment format
 *
 * The first sentence of the long description starts here and continues on this
 * line for a while finally concluding here at the end of this paragraph.
 *
 * The long description is ideal for more detailed explanations and
 * documentation. It can include example HTML, URLs, or any other information
 * that is deemed necessary or useful.
 *
 * @tag This is a tag named 'tag'
 *
 * TODO: This is a todo statement that describes an atomic task to be completed
 *   at a later date. It wraps after 80 characters and following lines are
 *   indented by 2 spaces.
 */

/**
 * TODO:
 *
 * => Write some code
 * => Make some lists
 *
 */

/*
span {
  color: blue;
  font-size: 1.5em;
}
*/

/*
<small class=tooltip><span>Lorem ipsum dolor</span></small>
*/

```
